import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lqqyyebbo.css';
import '../../css/o/o0emip9wc.css';
import '../../css/z/zql8s940c.css';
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
		"content": `<g class="cuyn6tgcc"><path class="lqqyyebbo"/><path class="o0emip9wc"/><path class="zql8s940c"/><path class="po-35gb7b"/><path class="wcjimybya"/><path class="h4aktcctj"/></g>`,
		"fallback": "fmicon:share-bulk",
	});
}

export default Component;
