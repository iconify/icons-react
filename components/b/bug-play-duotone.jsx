import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juzsim8el.css';
import '../../css/i/iwzcdnb3p.css';
import '../../css/k/kz4a29dlk.css';
import '../../css/s/s2-fklcrw.css';
import '../../css/s/scrjrq4pb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="juzsim8el"/><path class="iwzcdnb3p"/><path class="kz4a29dlk"/><path class="s2-fklcrw"/><path class="scrjrq4pb"/></g>`,
		"fallback": "lucide-extended:bug-play-duotone",
	});
}

export default Component;
