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
		"content": `<style>.dqk7u8a7y {
  cx: 39.135px;
  cy: 10.901px;
  r: 3.365px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.qkjelgwhv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M29.958 28.254a2.5 2.5 0 0 1-1.2-.264a2.5 2.5 0 0 1-.929-.812l-2.78-4.02l-2.151 6.353c-.146.43-.403.813-.746 1.107s-.757.49-1.2.567c-.444.076-.9.03-1.32-.133a2.5 2.5 0 0 1-1.065-.797l-1.891-2.427l-1.38 4.463a2.52 2.52 0 0 1-1.24 1.39a2.48 2.48 0 0 1-1.845.148a2.5 2.5 0 0 1-1.442-1.173a2.56 2.56 0 0 1-.25-1.854l2.789-9.038c.135-.44.387-.834.729-1.14a2.48 2.48 0 0 1 2.544-.475c.426.162.8.44 1.083.801l1.989 2.557l2.257-6.667c.144-.445.408-.84.761-1.142a2.48 2.48 0 0 1 2.594-.394c.426.183.793.482 1.06.864l3.407 4.933l4.608-7.593a16.25 16.25 0 0 0-10.302-5.812a16.15 16.15 0 0 0-11.482 2.742a16.47 16.47 0 0 0-6.638 9.858a16.62 16.62 0 0 0 1.688 11.802a16.33 16.33 0 0 0 9.129 7.554a16.13 16.13 0 0 0 11.78-.658a16.38 16.38 0 0 0 8.251-8.523c1.6-3.784 1.74-8.035.393-11.918l-5.157 8.496a2.5 2.5 0 0 1-.872.863c-.357.21-.76.328-1.172.342");
}
</style><path class="qkjelgwhv"/><circle class="dqk7u8a7y"/>`,
		"fallback": "arcticons:money-forward-me",
	});
}

export default Component;
