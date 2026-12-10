import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.u3vz-2b3q {
  fill: currentColor;
  d: path("M14.4 15a1.6 1.6 0 0 1 1.6 1.6c0 1.183-.8 2.4-3 2.4s-3-1.217-3-2.4a1.6 1.6 0 0 1 1.6-1.6zM13 2a2 2 0 0 1 2 2v6.365a2.75 2.75 0 0 0-1-.677V4a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h4.025c.039.336.123.675.27 1H5a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm4.8 13a1.2 1.2 0 0 1 1.2 1.2c0 .888-.6 1.8-2.25 1.8h-.046A3.4 3.4 0 0 0 17 16.6a2.6 2.6 0 0 0-.55-1.6zM13 10.5a1.75 1.75 0 1 1 0 3.5a1.75 1.75 0 0 1 0-3.5m4 1a1.25 1.25 0 1 1 0 2.5a1.25 1.25 0 0 1 0-2.5m-.5-2a.5.5 0 0 1 .5.5v.5c-.36 0-.699.085-1 .234V9.5zm0-3.5a.5.5 0 0 1 .5.5V8a.5.5 0 0 1-.5.5H16V6zm-4-1a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-7a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5zM6 7h6V6H6z");
}
</style><path class="u3vz-2b3q"/>`,
		"fallback": "fluent:notebook-people-20-regular",
	});
}

export default Component;
