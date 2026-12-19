import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t4a91240i.css';
import '../../css/v/vducyrevt.css';
import '../../css/y/ydduqeiwq.css';
import '../../css/o/o3n4_fbaj.css';
import '../../css/e/e3797qidn.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t4a91240i"/><path class="vducyrevt"/><path class="ydduqeiwq"/><path class="o3n4_fbaj"/><path class="e3797qidn"/><path class="rsrhfac5n"/></g>`,
		"fallback": "fmicon:camera-slash-broken",
	});
}

export default Component;
