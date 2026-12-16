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
		"content": `<style>.dbvavxbgu {
  cx: 9.53px;
  cy: 19.69px;
  r: 5.03px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.nbu3agi5o {
  cx: 24px;
  cy: 19.69px;
  r: 9.44px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.un3qsz6gz {
  cx: 38.47px;
  cy: 19.69px;
  r: 5.03px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.zfa7c4blt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M15.59 37.75v-8h1.3a4 4 0 0 1 0 8zm10.921-1a1.94 1.94 0 0 1-1.7 1a2.006 2.006 0 0 1-2-2v-1.3a2 2 0 1 1 4 0v.7h-4m5.599-2.7l2 5.3l2-5.3");
}
</style><circle class="nbu3agi5o"/><circle class="dbvavxbgu"/><circle class="un3qsz6gz"/><path class="zfa7c4blt"/>`,
		"fallback": "arcticons:nextcloud-dev",
	});
}

export default Component;
