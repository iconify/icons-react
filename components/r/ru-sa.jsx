import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bc1fd0lxe.css';
import '../../css/e/er099gbue.css';
import '../../css/o/ogydr213b.css';
import '../../css/c/c3jpjnb5z.css';
import '../../css/g/gn7ptfb-i.css';
import '../../css/o/odejm0b4p.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="er099gbue"/><path class="ogydr213b"/><path class="c3jpjnb5z"/><path class="gn7ptfb-i"/><circle class="odejm0b4p"/></g>`,
		"fallback": "circle-flags:ru-sa",
	});
}

export default Component;
