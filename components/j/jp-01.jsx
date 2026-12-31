import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bc1fd0lxe.css';
import '../../css/e/eznob0bun.css';
import '../../css/u/u5fzzkb5n.css';
import '../../css/t/tae5hybvb.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="eznob0bun"/><path class="u5fzzkb5n"/><path class="tae5hybvb"/></g>`,
		"fallback": "circle-flags:jp-01",
	});
}

export default Component;
