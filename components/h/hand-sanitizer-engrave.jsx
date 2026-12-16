import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/r/rzxi50-pr.css';
import '../../css/f/fbwnhlb4x.css';
import '../../css/k/kj9zbubgh.css';
import '../../css/d/dsw0gkb3y.css';
import '../../css/u/uaudrsbah.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="rzxi50-pr wm-k"/><path class="fbwnhlb4x wm-a"/><path class="kj9zbubgh wm-shadow"/><path class="dsw0gkb3y wm-k"/><path class="uaudrsbah wm-a"/></g>`,
		"fallback": "withicons:hand-sanitizer-engrave",
	});
}

export default Component;
