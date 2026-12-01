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
		"content": `<style>.gw3pv5fcu {
  width: 20px;
  height: 20px;
  x: 11px;
  y: 11px;
  fill: var(--svg-color--0e6e6e, #0e6e6e);
  rx: 4.4px;
}

.kfom7cc5r {
  cx: 25.75px;
  cy: 23.25px;
  r: 1.5px;
  fill: var(--svg-color--fff, #fff);
}

.o4w4mrrxg {
  fill: var(--svg-color--4fc7c0, #4fc7c0);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.p5l0i8bez {
  cx: 25.75px;
  cy: 18.75px;
  r: 1.5px;
  fill: var(--svg-color--fff, #fff);
}

.xw8mnvrvp {
  fill: var(--svg-color--4fc7c0, #4fc7c0);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.yo9zh7bbx {
  fill: var(--svg-color--fff, #fff);
  d: path("M14.5 15h4v12h-4zm6 0h1.75v12H20.5z");
}
</style><path class="o4w4mrrxg"/><path class="xw8mnvrvp"/><g transform="translate(-1.1 -1.1)"><rect class="gw3pv5fcu"/><path class="yo9zh7bbx"/><circle class="p5l0i8bez"/><circle class="kfom7cc5r"/></g>`,
		"fallback": "vscode-icons:folder-type-kadence-opened",
	});
}

export default Component;
