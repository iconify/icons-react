import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sdiqwlbrr.css';
import '../../css/s/s7jua8bsm.css';
import '../../css/u/udjhb54sj.css';
import '../../css/i/ibd_o3bik.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sdiqwlbrr"/><path class="s7jua8bsm"/><path class="udjhb54sj"/><path class="ibd_o3bik"/></g>`,
		"fallback": "fmicon:hashtag-programing-twotone",
	});
}

export default Component;
