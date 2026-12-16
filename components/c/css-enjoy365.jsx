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
		"content": `<style>.j3s9ivbxi {
  width: 37px;
  height: 37px;
  x: 5.5px;
  y: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4px;
  ry: 4px;
}

.jeuodacyw {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M34.511 34.718c-.336-.438-.757-.6-1.344-.6h-.807a1.369 1.369 0 1 0-.003 2.74h.896c.377 0 .719.153.966.4l-.004-.004l1.586 1.743c.462.408.757.6 1.344.6h.811c.755 0 1.367-.611 1.367-1.366v-.006c0-.755-.612-1.367-1.367-1.367h-.895a1.37 1.37 0 0 1-1.369-1.37c0-.757.615-1.37 1.372-1.37h.807c.586 0 1.008.162 1.344.6m-9.845-.074a2.74 2.74 0 1 0-1.616 4.953c1.315 0 1.455-1.002 2.669-1.002s1.223 1.003 2.345 1.003c.478 0 .779-.182 1.06-.392");
}

.l2i3y8b7o {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.66 20.668c.554-.461 1.15-.672 2.49-.668l.31.002a2 2 0 1 1 0 3.999m-1.536 0h1.536m11.185 3.324c.553.463 1.088.675 2.428.675h.23a2.243 2.243 0 1 0 0-4.485h-2.658V20h4.9m-21.353 6.99a2 2 0 0 1-3.738-.99v-1.3a2 2 0 1 1 4 0v.65h-4");
}

.lceyb-biz {
  cx: 27.186px;
  cy: 25.35px;
  r: 2.65px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.rsd4hfblf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M29.602 20.976c-.442-.579-1.114-.976-2.23-.976h-.186a2.65 2.65 0 0 0-2.65 2.65v2.7m-6.875 1.975c.552.463 1.149.675 2.488.675h.312a2 2 0 1 0 0-4");
}
</style><rect class="j3s9ivbxi"/><path class="jeuodacyw"/><circle class="lceyb-biz"/><path class="rsd4hfblf"/><path class="l2i3y8b7o"/>`,
		"fallback": "arcticons:css-enjoy365",
	});
}

export default Component;
