import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xbm3e4abu.css';
import '../../css/z/z8wo54bvc.css';
import '../../css/a/ath3mslsd.css';
import '../../css/y/ya3fkfb5o.css';
import '../../css/t/twdw27bca.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xbm3e4abu"/><path class="z8wo54bvc"/><path class="ath3mslsd"/><path class="ya3fkfb5o"/><path class="twdw27bca"/></g>`,
		"fallback": "biskit:delivery-truck-remove",
	});
}

export default Component;
