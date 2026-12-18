# Git Basics – Workflow Notes

**Student:** Nirajan Sah  
**University:** University of Roehampton  
**Module:** Software Development 2 (SD2)  
**Repository:** sd2  
**GitHub Username:** nirajansah2060-a11y

## 1. Introduction

This document describes the basic Git workflow used in Lab 1. It explains how to create a repository, manage files, track changes and upload commits to GitHub.

## 2. Practical Workflow

The main activities covered are:

1. Create a public GitHub repository named `sd2`.
2. Install Git for Windows.
3. Configure the Git username and email address.
4. Clone the GitHub repository to the local computer.
5. Create the file `roehampton-nirajan-sah.txt`.
6. Check the repository status.
7. Stage the changes.
8. Commit the changes with a descriptive message.
9. Push the commit to GitHub.
10. Verify that the files are visible in the online repository.

## 3. Git Commands

### Configure Git

```bash
git config --global user.name "Nirajan Sah"
git config --global user.email "YOUR_GITHUB_EMAIL"
```

### Clone the Repository

```bash
git clone https://github.com/nirajansah2060-a11y/sd2.git
```

### Check Repository Status

```bash
git status
```

### Stage Changes

```bash
git add .
```

### Commit Changes

```bash
git commit -m "Complete Lab 1 Git Basics"
```

### Push Changes to GitHub

```bash
git push origin main
```

## 4. Important Git Concepts

- **Repository:** A location where project files and their history are maintained.
- **Clone:** Creates a local copy of a remote repository.
- **Working Directory:** The local folder where project files are edited.
- **Staging Area:** Holds changes selected for the next commit.
- **Commit:** Records a snapshot of changes.
- **Push:** Uploads local commits to a remote repository.
- **Pull:** Downloads and integrates changes from a remote repository.
- **Branch:** Provides a separate line of development.
- **Origin:** The default name commonly assigned to the remote repository.

## 5. Repository Details

**Repository URL:**  
https://github.com/nirajansah2060-a11y/sd2

**Branch:** `main`

**Lab 1 folder:** `Lab01-Git-Basics/`

## 6. Conclusion

This laboratory introduces the fundamental Git commands and version control concepts. The activities provide an understanding of how files are tracked, changes are committed and project updates are shared through GitHub.
