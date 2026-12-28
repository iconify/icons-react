import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/blwzpdb9j.css';
import '../../css/u/uej2gqr3v.css';
import '../../css/v/vafiluwli.css';
import '../../css/q/qqny4jbig.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="blwzpdb9j"/><path class="uej2gqr3v"/><path class="vafiluwli"/><path class="qqny4jbig"/>`,
		"fallback": "flag:aw-1x1",
	});
}

export default Component;
