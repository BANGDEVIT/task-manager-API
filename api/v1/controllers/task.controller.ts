import { Request, Response } from "express";
import Task from "../../../models/task.model";
import paginationHelper from "../../../helper/pagination";
import objectSearchHelper from "../../../helper/search";

export const index = async (req: Request, res: Response) => {
  //Find
  interface Find {
    deleted: boolean;
    status?: string;
    title?: RegExp;
  }

  const find: Find = {
    deleted: false,
  };

  if (req.query.status) {
    find.status = req.query.status.toString();
  }
  //End find

  //Sort
  const sort = {};
  if (req.query.sortKey && req.query.sortValue) {
    const sortKey = req.query.sortKey.toLocaleString();
    sort[sortKey] = req.query.sortValue;
  }
  //End Sort

  //Pagination
  const intiPagination = {
    currentPage: 1,
    limitItems: 4,
  };

  const countTasks = await Task.countDocuments(find);
  const objectPagination = paginationHelper(
    intiPagination,
    req.query,
    countTasks
  );
  //End Pagination

  //Search
  const objectSearch = objectSearchHelper(req.query);
  if (req.query.keyword) {
    find.title = objectSearch.regex;
  }
  //End Search

  const task = await Task.find(find)
    .sort(sort)
    .limit(objectPagination.limitItems)
    .skip(objectPagination.skip);
  res.json(task);
};

export const detail = async (req: Request, res: Response) => {
  const id: String = req.params.id;
  const task = await Task.findOne({
    _id: id,
    deleted: false,
  });

  console.log(task);
  res.json(task);
};

export const changeStatus = async (req: Request, res: Response) => {
  const id: string = req.params.id;
  const status: string = req.body.status;

  await Task.updateOne({ _id: id }, { status: status });

  try {
    res.json({
      code: 200,
      message: "updated success",
    });
  } catch (error) {
    res.json({
      code: 400,
      message: "not exist",
    });
  }
};

export const changeMulti = async (req: Request, res: Response) => {
  try {
    enum Key {
      STATUS = "status",
      DELETE = "delete",
    }

    const ids: string[] = req.body.ids;
    const key: string = req.body.key;
    const value: string = req.body.value;

    switch (key) {
      case Key.STATUS:
        await Task.updateMany(
          {
            _id: { $in: ids },
          },
          {
            status: value,
          }
        );
        break;
      case Key.DELETE:
        await Task.updateMany(
          {
            _id: { $in: ids },
          },
          {
            deleted: true,
            deletedAt: new Date(),
          }
        );
        break;
      default:
        break;
    }

    res.json({
      code: 200,
      message: "Updated Success",
    });
  } catch (error) {
    res.json({
      code: 400,
      message: "Not exits",
    });
  }
};

export const create = async (req: Request, res: Response) => {
  try {
    const task = new Task(req.body);
    const data = await task.save();

    res.json({
      code: 200,
      message: "Updated Success",
      data: data,
    });
  } catch (error) {
    res.json({
      code: 400,
      message: "Bug",
    });
  }
};

export const edit = async (req: Request, res: Response) => {
  try {
    const id: string = req.params.id;

    await Task.updateOne(
      {
        _id: id,
      },
      req.body
    );

    res.json({
      code: 200,
      message: "Updated Success",
    });
  } catch (error) {
    res.json({
      code: 400,
      message: "Bug",
    });
  }
};

export const deleteTask = async (req: Request, res: Response) => {
  try {
    const id: string = req.params.id;

    await Task.updateOne(
      {
        _id: id,
      },
      {
        deleted: true,
        deletedAt: new Date(),
      }
    );

    res.json({
      code: 200,
      message: "Updated Success",
    });
  } catch (error) {
    res.json({
      code: 400,
      message: "Bug",
    });
  }
};
