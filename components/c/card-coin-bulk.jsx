import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wi0bq-b9f.css';
import '../../css/a/ab8yhlbom.css';
import '../../css/c/ch6ug22sh.css';
import '../../css/i/idqf1bcwg.css';
import '../../css/w/w5wklvzta.css';
import '../../css/u/ug1jj5brs.css';
import '../../css/f/fldokbcgn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="wi0bq-b9f"/><path class="ab8yhlbom"/><g clip-rule="evenodd" class="ch6ug22sh"><path class="idqf1bcwg"/><path class="w5wklvzta"/></g><path class="ug1jj5brs"/><path class="fldokbcgn"/></g>`,
		"fallback": "fmicon:card-coin-bulk",
	});
}

export default Component;
