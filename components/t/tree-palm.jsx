import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/vgjtd2biy.css';
import '../../css/b/b-nbsvbnm.css';
import '../../css/o/ojejvibdw.css';
import '../../css/v/v95sh2bsi.css';
import '../../css/z/zy-o9pbbi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="vgjtd2biy"/><path class="b-nbsvbnm"/><path class="ojejvibdw"/><path class="v95sh2bsi"/><path class="zy-o9pbbi"/></g>`,
		"fallback": "matita:tree-palm",
	});
}

export default Component;
