import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nqk018b5m.css';
import '../../css/u/u1k43xqgo.css';
import '../../css/i/i95i55yyb.css';
import '../../css/r/ruuyjdbxg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nqk018b5m"/><rect class="u1k43xqgo"/><line x1="7" x2="7" y1="10.5" y2="16"/><rect class="i95i55yyb"/><line x1="12" x2="12" y1="8" y2="15"/><rect class="ruuyjdbxg"/><line x1="17" x2="17" y1="10.5" y2="16"/></g>`,
		"fallback": "nodo:acupuncture",
	});
}

export default Component;
