import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.xvutileri {
  fill: currentColor;
  d: path("M12.01 22H12l.005-.001zm-.4-19.89c.24-.15.54-.15.78 0c4.28 2.62 7.89 2.99 7.93 2.99c.38.04.68.36.68.75V12c0 7.24-8.42 9.86-8.78 9.97a.8.8 0 0 1-.43 0C11.43 21.86 3 19.24 3 12V5.85c0-.39.29-.71.68-.75c.04 0 3.65-.38 7.93-2.99m4.67 6.86a.75.75 0 0 0-1.06 0l-4.47 4.47l-1.97-1.97l-.084-.072a.75.75 0 0 0-.976 1.132l2.5 2.5l.084.072a.75.75 0 0 0 .976-.072l5-5l.072-.084a.75.75 0 0 0-.072-.976");
}
</style><path class="xvutileri"/>`,
		"fallback": "fluent:shield-task-24-filled",
	});
}

export default Component;
