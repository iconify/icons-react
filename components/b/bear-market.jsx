import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c075gebtz.css';
import '../../css/s/spamxuyex.css';
import '../../css/k/k7t6-1e8h.css';
import '../../css/c/cyr9b449i.css';
import '../../css/o/ofcasjlts.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="c075gebtz"/><path class="spamxuyex"/><circle class="k7t6-1e8h"/><circle class="cyr9b449i"/><rect class="ofcasjlts"/></g>`,
		"fallback": "nodo:bear-market",
	});
}

export default Component;
