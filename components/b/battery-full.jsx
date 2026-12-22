import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/m/mqhhmxqvy.css';
import '../../css/x/xl1q8mbof.css';
import '../../css/s/sihw_fbkt.css';
import '../../css/w/w7cikbcgw.css';
import '../../css/x/xcl1ecbpl.css';
import '../../css/y/yyuopvb9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="mqhhmxqvy"/><path class="xl1q8mbof"/><path class="sihw_fbkt"/><path class="w7cikbcgw"/><path class="xcl1ecbpl"/><path class="yyuopvb9f"/></g>`,
		"fallback": "matita:battery-full",
	});
}

export default Component;
