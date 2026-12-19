import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bq93vmbov.css';
import '../../css/q/qo4ujbchl.css';
import '../../css/h/hskkkrb4j.css';
import '../../css/x/xbwcx7bkz.css';
import '../../css/d/ddimwmlbr.css';
import '../../css/s/siizc5eba.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bq93vmbov"/><path class="qo4ujbchl"/><path class="hskkkrb4j"/><path class="xbwcx7bkz"/><path class="ddimwmlbr"/><path class="siizc5eba"/></g>`,
		"fallback": "fmicon:monitor-mobbile-outline",
	});
}

export default Component;
