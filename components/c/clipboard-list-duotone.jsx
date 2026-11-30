import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hcy6nbc6c.css';
import '../../css/t/to9rd8bqg.css';
import '../../css/f/f21qdeb7h.css';
import '../../css/n/n86k7nb-x.css';
import '../../css/p/pmv9af26x.css';
import '../../css/f/fcwlc9ihp.css';
import '../../css/t/to-g7feek.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="hcy6nbc6c"/><path class="to9rd8bqg"/><path class="to9rd8bqg"/><path class="f21qdeb7h"/><path class="n86k7nb-x"/><path class="pmv9af26x"/><path class="fcwlc9ihp"/><path class="to-g7feek"/></g>`,
		"fallback": "kineticons:clipboard-list-duotone",
	});
}

export default Component;
