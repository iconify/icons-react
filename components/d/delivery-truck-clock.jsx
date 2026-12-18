import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fymr9xb2k.css';
import '../../css/z/z8wo54bvc.css';
import '../../css/a/ath3mslsd.css';
import '../../css/e/evlxolrfz.css';
import '../../css/h/hy6v1qb9s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fymr9xb2k"/><path class="z8wo54bvc"/><path class="ath3mslsd"/><path class="evlxolrfz"/><path class="hy6v1qb9s"/></g>`,
		"fallback": "biskit:delivery-truck-clock",
	});
}

export default Component;
