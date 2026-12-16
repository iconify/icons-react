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

.zvlrjbbfs {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m23.025 20.423l-1.789 7.154l-1.788-7.154l-1.789 7.154l-1.789-7.154m-6.228 6.371c.438.57.989.783 1.754.783h1.06c.985 0 1.784-.799 1.784-1.784v-.008c0-.986-.799-1.785-1.785-1.785h-1.168C10.3 24 9.5 23.2 9.5 22.213c0-.989.802-1.79 1.79-1.79h1.054c.766 0 1.316.212 1.754.784m18.162 3.971v.03a2.37 2.37 0 1 1-4.74 0v-2.415a2.37 2.37 0 0 1 4.74 0v.029m5.455 2.385h-3.17m-.785 2.37l2.37-7.154l2.37 7.154m-12.83-7.154l-1.789 7.154");
}
</style><rect class="j3s9ivbxi"/><path class="zvlrjbbfs"/>`,
		"fallback": "arcticons:myswica",
	});
}

export default Component;
