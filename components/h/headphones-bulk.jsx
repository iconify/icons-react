import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a383gwbsh.css';
import '../../css/d/dbme14bsi.css';
import '../../css/i/i9npqty5w.css';
import '../../css/z/ziyodxbld.css';
import '../../css/p/pa-pbdb5a.css';
import '../../css/k/krgg0xhdq.css';
import '../../css/y/yx5a76bod.css';
import '../../css/e/e90n74bvw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="a383gwbsh"/><path class="dbme14bsi"/><path class="i9npqty5w"/><path class="ziyodxbld"/><path class="pa-pbdb5a"/><path class="krgg0xhdq"/><path class="yx5a76bod"/><path class="e90n74bvw"/></g>`,
		"fallback": "fmicon:headphones-bulk",
	});
}

export default Component;
