import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/n/n0otu5r-v.css';
import '../../css/y/y8if41bmv.css';
import '../../css/x/x48qhplwd.css';
import '../../css/z/z50iftowg.css';
import '../../css/d/duionkbpx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="n0otu5r-v wm-shadow"/><path class="wm-shadow y8if41bmv"/><path class="x48qhplwd"/><path class="z50iftowg"/><path class="duionkbpx"/></g>`,
		"fallback": "withicons-brutal:pen-tool",
	});
}

export default Component;
