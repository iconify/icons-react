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
		"content": `<style>.wf6ggcc7u {
  fill: currentColor;
  d: path("M9.723 2.084a.5.5 0 0 1 .554 0a15.05 15.05 0 0 0 6.293 2.42A.5.5 0 0 1 17 5v4.5c0 3.891-2.307 6.73-6.82 8.467a.5.5 0 0 1-.36 0C5.307 16.23 3 13.39 3 9.5V5a.5.5 0 0 1 .43-.495a15.05 15.05 0 0 0 6.293-2.421M9.6 3.346A16 16 0 0 1 4 5.428V9.5c0 3.392 1.968 5.863 6 7.463c4.032-1.6 6-4.071 6-7.463V5.428a16 16 0 0 1-5.6-2.082l-.4-.25zm3.051 4.3a.5.5 0 0 1 .765.638l-.058.07l-4.004 4.004a.5.5 0 0 1-.638.058l-.07-.058l-2-2a.5.5 0 0 1 .638-.764l.07.057L9 11.298z");
}
</style><path class="wf6ggcc7u"/>`,
		"fallback": "fluent:shield-task-20-regular",
	});
}

export default Component;
