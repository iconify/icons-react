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
		"content": `<style>.drbi6_zww {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M17.701 22.164c0 3.46 2.23 6.268 4.67 6.908m4.296-7.971h8.296v3.623h-8.296m.148-1.811h8.148m-9.329-1.956c.982-.258 3.191-1.385 3.849-2.029");
}

.dti_1w0cg {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M16.166 22.164h5.612c0 3.46-2.526 6.268-4.966 6.908");
}

.ebcbiigpa {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M12 29.072V18.928h2.37l-.886 3.237s1.491 2.183 1.123 3.526c-.19.695-1.271.694-1.422.145m1.482 3.236c1.892-1.85 1.482-10.144 1.482-10.144h6.222");
}

.j3s9ivbxi {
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

.uhlkkwbpn {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M30.667 25.884s.729.694 1.175 1.45");
}

.wy9bo_0ka {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m32.149 21.101l1.63-1.594h-5.08m5.079 7.826v.29c0 .8-.96 1.45-1.778 1.45h-2.074c-.818 0-1.481-.65-1.481-1.45v-1.74m-1.578.291c-.356 1.005-1.237 2.348-1.237 2.348m8.984-2.348s.917 1.12 1.386 1.913");
}
</style><rect class="j3s9ivbxi"/><path class="ebcbiigpa"/><path class="dti_1w0cg"/><path class="drbi6_zww"/><path class="wy9bo_0ka"/><path class="uhlkkwbpn"/>`,
		"fallback": "arcticons:hankyu-alt",
	});
}

export default Component;
