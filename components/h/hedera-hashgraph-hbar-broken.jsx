import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vduztywre.css';
import '../../css/m/mq1tr3goi.css';
import '../../css/q/qb_yam79x.css';
import '../../css/b/bmbvncbkm.css';
import '../../css/u/uvukslrpe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vduztywre"/><path class="mq1tr3goi"/><path class="qb_yam79x"/><path class="bmbvncbkm"/><path class="uvukslrpe"/></g>`,
		"fallback": "fmicon:hedera-hashgraph-hbar-broken",
	});
}

export default Component;
