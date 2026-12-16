import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/o/ohy0ebbjs.css';
import '../../css/r/rz2pl-zmt.css';
import '../../css/z/z4qt_gbfp.css';
import '../../css/c/chr5ap0qs.css';
import '../../css/z/zz-q6xjai.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="ohy0ebbjs wm-shadow"/><path class="rz2pl-zmt wm-shadow"/><path class="z4qt_gbfp"/><path class="chr5ap0qs"/><path class="zz-q6xjai"/></g>`,
		"fallback": "withicons-brutal:avatar-unicorn",
	});
}

export default Component;
