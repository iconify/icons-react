import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/x7s_lvscy.css';
import '../../css/v/vvjur2tby.css';
import '../../css/d/dms53wbmr.css';
import '../../css/z/z4fdhk23k.css';
import '../../css/s/svn510c5s.css';
import '../../css/p/p9_2lgblr.css';

const viewBox = {"width":300,"height":300};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="x7s_lvscy"/><path class="vvjur2tby"/><path class="dms53wbmr"/><path class="z4fdhk23k"/><path class="svn510c5s"/><path class="p9_2lgblr"/>`,
		"fallback": "thesvg-color:lleve-cargas",
	});
}

export default Component;
