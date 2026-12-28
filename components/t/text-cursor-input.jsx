import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/g/gnkhtjdhp.css';
import '../../css/a/arzy0ccdy.css';
import '../../css/h/hlpj2vbqo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><mask id="SVGU9bowuvZ" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="gnkhtjdhp"/></mask></defs><g mask="url(#SVGU9bowuvZ)"><path class="arzy0ccdy"/></g><path class="hlpj2vbqo"/></g>`,
		"fallback": "kubai-line:text-cursor-input",
	});
}

export default Component;
