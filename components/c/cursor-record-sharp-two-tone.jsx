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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.taj9ipbiw {
  fill: currentColor;
  d: path("M18 17C18.5523 17 19 17.4477 19 18C19 18.5523 18.5523 19 18 19C17.4477 19 17 18.5523 17 18C17 17.4477 17.4477 17 18 17Z");
  stroke: none;
}

.tps56_6dp {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 2L6.4264 15.0447L9.5181 9.3152L15.0263 6.6463L2 2ZM18 13C20.7614 13 23 15.2386 23 18C23 20.7614 20.7614 23 18 23C15.2386 23 13 20.7614 13 18C13 15.2386 15.2386 13 18 13Z");
  stroke: none;
}

.ywqeztbrz {
  d: path("M2 2L6.4264 15.0447L9.5181 9.3152L15.0263 6.6463L2 2ZM18 14C20.2091 14 22 15.7909 22 18C22 20.2091 20.2091 22 18 22C15.7909 22 14 20.2091 14 18C14 15.7909 15.7909 14 18 14Z");
}
</style><g class="gp_8x1bzb"><path class="tps56_6dp"/><path class="ywqeztbrz"/><path class="taj9ipbiw"/></g>`,
		"fallback": "keyline-icons:cursor-record-sharp-two-tone",
	});
}

export default Component;
