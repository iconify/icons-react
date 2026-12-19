import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/s/s-zxoqbhr.css';
import '../../css/o/o4djvsb-w.css';
import '../../css/g/g466y1bqp.css';
import '../../css/b/blotwac7o.css';
import '../../css/q/qia_wdb_a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="s-zxoqbhr"/><path class="o4djvsb-w"/><path class="g466y1bqp"/><path class="blotwac7o"/><path class="qia_wdb_a"/></g>`,
		"fallback": "fmicon:ruler-broken",
	});
}

export default Component;
