import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cwgh5ob7a.css';
import '../../css/g/g_xmp-bjf.css';
import '../../css/g/g5an__15g.css';
import '../../css/p/pbmuytb4y.css';
import '../../css/s/s7x2dfbtm.css';
import '../../css/v/v4jk6357w.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="cwgh5ob7a"/><path class="g_xmp-bjf"/><g class="g5an__15g"><path class="pbmuytb4y"/><path class="s7x2dfbtm"/></g><path class="v4jk6357w"/>`,
		"fallback": "flag:ao-1x1",
	});
}

export default Component;
