import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/x/x50x6xbsi.css';
import '../../css/t/tkkj2ty1y.css';
import '../../css/b/bnsf9xbay.css';
import '../../css/q/q3ebmqj0t.css';
import '../../css/w/woru7kbfd.css';
import '../../css/a/asfvijbny.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="wm-shadow x50x6xbsi"/><path class="tkkj2ty1y wm-shadow"/><path class="bnsf9xbay"/><path class="q3ebmqj0t"/><path class="woru7kbfd"/><path class="asfvijbny"/></g>`,
		"fallback": "withicons-brutal:chart-column-stacked",
	});
}

export default Component;
