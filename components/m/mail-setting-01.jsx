import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dx2tnnbld.css';
import '../../css/t/t0xlz7zgs.css';
import '../../css/x/xbl9q9bgm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dx2tnnbld"/><path class="t0xlz7zgs"/><path class="xbl9q9bgm"/></g>`,
		"fallback": "hugeicons:mail-setting-01",
	});
}

export default Component;
