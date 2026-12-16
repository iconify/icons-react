import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.la7j_jbqp {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m42.487 19.144l-.41-2.404c-.118-.763-.44-1.407-.675-1.407s-.44.645-.44 1.437v.645c0 .762-.645 1.437-1.437 1.437h-1.26m0 1.73h2.99c.821-.059 1.35-.675 1.232-1.437m-5.69-2.051h-7.858c-.059 0-.088 0-.118.029v-.381c0-.763-.205-1.437-.44-1.437s-.527.645-.674 1.407l-.41 2.404c-.118.762.41 1.407 1.202 1.407h2.375c.234 0 .469-.03.674-.088m-4.076-2.346c.088-.528-.937-1.026-1.465-1.026H9.437a.86.86 0 0 0-.791.528L5.537 22.37c-.058.088-.058.176.03.264l.586.703a.225.225 0 0 0 .293.03l2.111-1.671v10.12c0 .498.382.88.88.88h4.691c.499 0 .88-.382.88-.88v-3.52c0-.498.38-.879.88-.879h11.7c.498 0 .879.381.879.88v3.519c0 .498.381.88.88.88h4.69c.499 0 .88-.382.88-.88v-4.457m-3.372-4.34v2.903c0 .762.645 1.437 1.437 1.437h3.841c.763 0 1.437-.646 1.437-1.437v-7.36c-.03-.821-.674-1.466-1.466-1.466");
}
</style><path class="la7j_jbqp"/>`,
		"fallback": "arcticons:rancher",
	});
}

export default Component;
