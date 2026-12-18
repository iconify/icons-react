import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/b/b1vlztbvq.css';
import '../../css/z/zabskzbpw.css';
import '../../css/r/r-5nfdzms.css';
import '../../css/s/sul8xtbfm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="b1vlztbvq"/><path class="zabskzbpw"/><path class="r-5nfdzms"/><path class="sul8xtbfm"/></g>`,
		"fallback": "biskit:voicemail-square",
	});
}

export default Component;
