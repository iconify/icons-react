import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/aa4nuq7fl.css';
import '../../css/f/ffs26fbkv.css';
import '../../css/w/ww8er7opi.css';
import '../../css/i/icp673bbo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="aa4nuq7fl"/><path class="ffs26fbkv"/><path class="ww8er7opi"/><path class="icp673bbo"/><path class="aa4nuq7fl"/></g>`,
		"fallback": "kineticons:road-duotone",
	});
}

export default Component;
