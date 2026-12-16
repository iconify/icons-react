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
		"content": `<style>.getbsnbio {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M7.243 16.227h33.7v18.6a3.254 3.254 0 0 1-3.252 3.252H10.495a3.254 3.254 0 0 1-3.252-3.252zm14.794-6.303l-11.488 1.735a2.26 2.26 0 0 0-1.694 1.246l-1.612 3.322l14.635-1.85l.953-3.565a.712.712 0 0 0-.794-.888m4.113 0l11.488 1.735c.735.11 1.369.577 1.694 1.246l1.612 3.322l-14.636-1.85l-.953-3.565a.712.712 0 0 1 .795-.888");
}

.qormm-brn {
  width: 2.804px;
  height: 6.056px;
  x: 28.477px;
  y: 21.705px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 1.402px;
  ry: 1.402px;
}

.t1tos2bpm {
  width: 2.804px;
  height: 6.056px;
  x: 16.719px;
  y: 21.705px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 1.402px;
  ry: 1.402px;
}

.zai2cxbbt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M28.028 32.416S26.626 33.425 24 33.425s-4.028-1.01-4.028-1.01");
}
</style><path class="getbsnbio"/><rect class="t1tos2bpm"/><rect transform="matrix(-1 0 0 -1 59.758 49.467)" class="qormm-brn"/><path class="zai2cxbbt"/>`,
		"fallback": "arcticons:pikpak",
	});
}

export default Component;
