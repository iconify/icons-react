import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/goc6awbxh.css';
import '../../css/j/jwd0hgblw.css';
import '../../css/k/kfowjfnxe.css';
import '../../css/d/dnag3_d5u.css';
import '../../css/a/a8hkjef-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="goc6awbxh"/><path class="jwd0hgblw"/><path class="kfowjfnxe"/><path class="dnag3_d5u"/><path class="a8hkjef-j"/></g>`,
		"fallback": "matita:mail-x",
	});
}

export default Component;
