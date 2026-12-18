import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uftmc5bup.css';
import '../../css/t/trdvn0bri.css';
import '../../css/h/hxm3anwiu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uftmc5bup"/><path class="trdvn0bri"/><path class="hxm3anwiu"/></g>`,
		"fallback": "biskit:token-up",
	});
}

export default Component;
