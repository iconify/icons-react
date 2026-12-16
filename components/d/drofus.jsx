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
		"content": `<style>.jol4npb2i {
  width: 11.443px;
  height: 7.612px;
  x: 16.989px;
  y: 21.483px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 1.473px;
  ry: 1.473px;
}

.mi4ndxbcy {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m27.478 25.905l-5.252-5.251");
}

.pyksrcbac {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("m42.5 10.883l-5.383 5.382l-5.382-5.382l5.382-5.382zm-6.942-1.56l.422.422m2.275 2.275l.422.422");
}

.wmaqeabum {
  width: 35.723px;
  height: 12.239px;
  x: 3.934px;
  y: 20.084px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 1.592px;
  ry: 1.592px;
}
</style><rect transform="rotate(135 21.796 26.204)" class="wmaqeabum"/><path class="pyksrcbac"/><rect transform="rotate(135 22.71 25.29)" class="jol4npb2i"/><path class="mi4ndxbcy"/>`,
		"fallback": "arcticons:drofus",
	});
}

export default Component;
