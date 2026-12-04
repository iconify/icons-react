import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/w6bl3uf3s.css';
import '../../css/h/h5yttlbry.css';
import '../../css/p/pvvrmlbcj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="w6bl3uf3s"/><path class="h5yttlbry"/><rect class="pvvrmlbcj"/></g>`,
		"fallback": "lucide:bug-stop",
	});
}

export default Component;
