import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/skir-rbsn.css';
import '../../css/g/ggy4-9bos.css';
import '../../css/n/nu1rhjbje.css';
import '../../css/x/xlnazebuq.css';
import '../../css/d/dx_fs1b3q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="skir-rbsn"/><line x1="3" x2="9.5" y1="16.5" y2="16.5"/><circle class="ggy4-9bos"/><circle class="nu1rhjbje"/><circle class="xlnazebuq"/><circle class="dx_fs1b3q"/></g>`,
		"fallback": "nodo:blizzard",
	});
}

export default Component;
