import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ucq6g3bbc.css';
import '../../css/c/ck4liwb1f.css';
import '../../css/l/lrsxiacsa.css';

const viewBox = {"width":72.3,"height":54.85};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ucq6g3bbc"/><path class="ck4liwb1f"/><path class="lrsxiacsa"/>`,
		"fallback": "thesvg-color:advanced-community",
	});
}

export default Component;
