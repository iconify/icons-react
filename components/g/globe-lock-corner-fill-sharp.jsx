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
		"content": `<style>.fdad-ob2o {
  fill: currentColor;
  d: path("M11.994 9H8.017q.035-1.097.164-2.187c.137-1.163.498-3.378 1.302-4.434C9.599 2.228 9.789 2 10 2c.158 0 .318.027.461.096c1.499.723 1.518 5.769 1.533 6.904M7.143 2.522c-.352.855-.578 1.767-.743 2.674A26 26 0 0 0 6.016 9H2.055a8.04 8.04 0 0 1 5.088-6.478M17.928 9h-3.934c-.016-1.218-.058-2.438-.2-3.648c-.106-.906-.264-1.818-.573-2.679a8.01 8.01 0 0 1 4.697 6.184q.01.07.01.143M2.055 11h3.961c.034 1.275.162 2.545.383 3.801c.166.907.391 1.818.742 2.672A8.03 8.03 0 0 1 2.055 11m5.962 0H12v2.166A3 3 0 0 0 10 16v.928a1 1 0 0 1-.418.813c-.258-.289-.435-.647-.582-1.002c-.332-.802-.529-1.671-.673-2.523A24 24 0 0 1 8.017 11M20 15h1a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-8a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1h1a3 3 0 1 1 6 0m-2 0a1 1 0 0 0-2 0Zm-4 2v3h6v-3Z");
}
</style><path class="fdad-ob2o"/>`,
		"fallback": "coolicons:globe-lock-corner-fill-sharp",
	});
}

export default Component;
