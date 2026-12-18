import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ap5c3d6ls {
  fill: var(--svg-color--29a8de, #29a8de);
  d: path("M27.293 28.082a8.8 8.8 0 0 0-2.382-1a13.3 13.3 0 0 0-2.48.464a8.29 8.29 0 0 1-6.723-2.193c-3.585-3.316-3.073-8.4 1.075-11.118a9.04 9.04 0 0 1 11.692 1.74a6.64 6.64 0 0 1-.767 9.262c-.8.711-1.09 1.3-.575 2.233a2.7 2.7 0 0 1 .161.611Zm-9.369-9.071a.96.96 0 1 0 .007-1.937a.96.96 0 1 0-.007 1.937m6.04-1.936a.97.97 0 0 0-.961.926a.955.955 0 1 0 .961-.926");
}

.tnul5p27g {
  fill: var(--svg-color--29a8de, #29a8de);
  d: path("M21.453 11.875a9.93 9.93 0 0 0-6.694 2.7a7.95 7.95 0 0 0-2.469 6.734c-1.016-.126-1.941-.264-2.872-.343a1.8 1.8 0 0 0-.975.165c-.9.51-1.77 1.086-2.8 1.727c.188-.852.31-1.6.526-2.316a.88.88 0 0 0-.4-1.165c-3.12-2.2-4.435-5.5-3.451-8.894a8.8 8.8 0 0 1 6.188-6.028a10.37 10.37 0 0 1 11.331 3.32a7.76 7.76 0 0 1 1.617 4.1ZM9.491 10.82a1.2 1.2 0 0 0-1.153-1.2a1.164 1.164 0 0 0-1.211 1.125a1.15 1.15 0 0 0 1.139 1.194a1.183 1.183 0 0 0 1.225-1.12Zm6.241-1.2a1.2 1.2 0 0 0-1.172 1.181a1.17 1.17 0 0 0 1.2 1.143a1.162 1.162 0 1 0-.031-2.325Z");
}
</style><path class="tnul5p27g"/><path class="ap5c3d6ls"/>`,
		"fallback": "vscode-icons:file-type-wxss",
	});
}

export default Component;
