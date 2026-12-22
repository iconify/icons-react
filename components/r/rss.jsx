import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/kl11pccpw.css';
import '../../css/v/vz749dblp.css';
import '../../css/i/i4j9_ac1k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="kl11pccpw"/><path class="vz749dblp"/><path class="i4j9_ac1k"/></g>`,
		"fallback": "matita:rss",
	});
}

export default Component;
