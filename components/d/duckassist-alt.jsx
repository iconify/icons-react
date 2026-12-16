import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ehdow0bee {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M45.49 9.565c-1.69 0-3.25.62-4.43 1.66a6.73 6.73 0 0 0-2.35 5.12");
}

.gjmd307pf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M29.08 45.215c-.4-.92-.83-1.84-1.27-2.75l-.29-.63c1.4.54 4.05 1.47 4.62 1.26c.1-.03.19-.17.26-.39c.36-1.16.29-4.48-.15-5.89c-.02-.08-.04-.14-.07-.21c-.1-.25-.21-.41-.34-.44c-.73-.16-3.57 1.85-4.65 2.64v-.02a1.7 1.7 0 0 0-.12-.46c-.06-.19-.6-.25-1.26-.19c0-.01-.01-.01-.01-.02c-1.1-2.42-1.63-5.08-1.52-7.74c10.92 5.3 18.52-2.45 12.43-1.17l-3.84.67c-1.99.24-5.35.83-6.18-1.85a1.362 1.362 0 0 1 1.91-1.03c3.41.72 10.4-2.68 10.4-2.68c3.62-1.41.59-3.17-1.52-2.48c-2.53.88-5.77 2.19-6.44 1.86c1.03-.85-.31-11.95-6.95-12.72c-.4-1.28-4.71-3.46-8.04-3.61a4.47 4.47 0 0 0-2.83.64c-.08-.04 2.13.56 1.81.78c-.71.2-1.86.15-2.23 1.39c2.17-.21 4.36-.01 6.46.58c-6.09.94-7.55 3.91-7.55 9.42a246 246 0 0 0 4.89 24.34a21.52 21.52 0 0 1-14.1-20.12c-.05-11.89 9.55-21.56 21.44-21.61c4.88 0 9.45 1.63 13.12 4.44a6.78 6.78 0 0 1-5.13 2.34a6.78 6.78 0 0 1 6.78 6.78c0-2.05.91-3.88 2.35-5.12c1.77 2.31 3.09 5 3.82 7.97c2.82 11.55-4.25 23.2-15.8 26.02");
}

.j0glefh2e {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M27.517 41.814c1.399.538 4.05 1.467 4.627 1.262c.773-.216.597-6.712-.303-6.927c-.734-.167-3.571 1.849-4.647 2.631a2.4 2.4 0 0 0-.127-.479c-.06-.186-.597-.245-1.253-.186m6.116-28.55c2.05 0 3.89-.91 5.13-2.34a6.75 6.75 0 0 0 1.65-4.44m-6.78 6.78a6.78 6.78 0 0 1 6.78 6.78m.003-13.559a6.78 6.78 0 0 0 6.78 6.78");
}

.tzqlu6b9s {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M25.814 38.115c-.81.005-1.6.25-2.27.705c-1.722-.822-5.165-2.407-5.205-1.419c-.127 1.291 0 6.663.685 7.054c.519.294 3.444-1.291 4.892-2.113h.02a5.55 5.55 0 0 0 3.219-.42a.4.4 0 0 0 .166-.216l.196.068");
}

.ya_w0fbux {
  cx: 27.243px;
  cy: 19.918px;
  r: 1.428px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.ztw7ktb6h {
  cx: 17.772px;
  cy: 20.896px;
  r: 1.595px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><circle class="ztw7ktb6h"/><circle class="ya_w0fbux"/><path class="tzqlu6b9s"/><path class="j0glefh2e"/><path class="ehdow0bee"/><path class="gjmd307pf"/>`,
		"fallback": "arcticons:duckassist-alt",
	});
}

export default Component;
