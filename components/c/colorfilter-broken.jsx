import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gdq-31bbj.css';
import '../../css/o/o7yk-6h-t.css';
import '../../css/y/y3igw-biu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gdq-31bbj"/><path class="o7yk-6h-t"/><path class="y3igw-biu"/></g>`,
		"fallback": "fmicon:colorfilter-broken",
	});
}

export default Component;
