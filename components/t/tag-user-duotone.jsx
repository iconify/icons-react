import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/a34xjux5s.css';
import '../../css/v/vpt20uzsm.css';
import '../../css/h/hsbtikbyw.css';
import '../../css/w/w1wdlpbqk.css';
import '../../css/l/llun0jgwp.css';
import '../../css/d/d68xwub9w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="a34xjux5s"/><path class="vpt20uzsm"/><path class="hsbtikbyw"/></g><path class="w1wdlpbqk"/><path class="llun0jgwp"/><path class="d68xwub9w"/></g>`,
		"fallback": "fmicon:tag-user-duotone",
	});
}

export default Component;
