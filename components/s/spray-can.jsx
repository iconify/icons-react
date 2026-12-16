import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/xjtzic5qw.css';
import '../../css/u/u3gsb7b2a.css';
import '../../css/z/zemn359yy.css';
import '../../css/k/k0-ooc1bp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-k xjtzic5qw"/><path class="u3gsb7b2a"/><path class="zemn359yy"/><path class="k0-ooc1bp wm-s"/></g>`,
		"fallback": "withicons-bauhaus:spray-can",
	});
}

export default Component;
