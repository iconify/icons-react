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
		"content": `<style>.ze97g2c0t {
  fill: currentColor;
  d: path("M14.5 10a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9m-5.292 3a5.5 5.5 0 0 0 .394 4H9a2 2 0 0 1-2-2v-2zm5.292-1a.5.5 0 0 0-.5.5V14h-1.5a.5.5 0 0 0 0 1H14v1.5a.5.5 0 0 0 1 0V15h1.5a.5.5 0 0 0 0-1H15v-1.5a.5.5 0 0 0-.5-.5M13 9.208A5.5 5.5 0 0 0 9.602 12H7V8h6zM11 3a2 2 0 0 1 2 2v2H7V5a2 2 0 0 1 2-2z");
}
</style><path class="ze97g2c0t"/>`,
		"fallback": "fluent:table-column-add-20-filled",
	});
}

export default Component;
