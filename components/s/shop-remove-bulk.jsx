import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/abqh3rmpd.css';
import '../../css/f/f7n6lwb_f.css';
import '../../css/z/zaho-tbqz.css';
import '../../css/w/w038nzkcm.css';
import '../../css/c/cey8udkcb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="abqh3rmpd"/><path class="f7n6lwb_f"/><path class="zaho-tbqz"/><path class="w038nzkcm"/><path class="cey8udkcb"/></g>`,
		"fallback": "fmicon:shop-remove-bulk",
	});
}

export default Component;
