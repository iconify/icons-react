import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.teup63tpt {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 4C16.4182 4 20 7.5818 20 12C20 16.4182 16.4182 20 12 20C7.5818 20 4 16.4182 4 12C4 7.5818 7.5818 4 12 4ZM12 4L12 1M20 12L23 12M12 20L12 23M4 12L1 12M6.711 2.85L8 5.08M16 18.94L17.289 21.17M2.837 6.71L5.069 8M18.926 16L21.158 17.29M2.842 17.29L5.074 16M18.931 8L21.163 6.71M6.711 21.17L8 18.94M16 5.08L17.289 2.85M10.2116 9L14.6383 12L10.2116 15Z");
}
</style><path class="teup63tpt"/>`,
		"fallback": "keyline-icons:cog-play-sharp",
	});
}

export default Component;
