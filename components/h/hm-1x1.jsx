import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v72wjjzip.css';
import '../../css/c/c1kcvvb4w.css';
import '../../css/n/nh9al-bvy.css';
import '../../css/v/v3canabei.css';
import '../../css/e/evlb-cchq.css';
import '../../css/h/hs0og3bqf.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v72wjjzip"/><path class="c1kcvvb4w"/><path class="nh9al-bvy"/><path class="v3canabei"/><path class="evlb-cchq"/><path class="hs0og3bqf"/>`,
		"fallback": "flag:hm-1x1",
	});
}

export default Component;
