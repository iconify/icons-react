import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gyb84vb5g.css';
import '../../css/f/fu0mtacrt.css';
import '../../css/u/uvkimrb6s.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gyb84vb5g"/><path class="fu0mtacrt"/><path class="uvkimrb6s"/>`,
		"fallback": "devicon:sonarqubeserver-wordmark",
	});
}

export default Component;
