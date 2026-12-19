import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kdd-jsb1w.css';
import '../../css/w/wjcjfpbxo.css';
import '../../css/k/k4tp8r-yn.css';
import '../../css/p/po-35gb7b.css';
import '../../css/w/wcjimybya.css';
import '../../css/h/h4aktcctj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="kdd-jsb1w"/><path class="wjcjfpbxo"/><path class="k4tp8r-yn"/><path class="po-35gb7b"/><path class="wcjimybya"/><path class="h4aktcctj"/></g>`,
		"fallback": "fmicon:share-bold",
	});
}

export default Component;
